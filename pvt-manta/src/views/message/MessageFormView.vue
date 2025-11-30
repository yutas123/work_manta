<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, onBeforeRouteLeave } from 'vue-router'
import { usePageDataStore } from '@/store'
import PageInner from '@/components/PageInner.vue'
import ButtonContainer from '@/components/ButtonContainer.vue'

// ダミーデータ
import messageQue from '@/assets/json/messageQue.json'
import HealthCheckItem from '@/components/HealthCheckItem.vue'
import IconContainer from '@/components/IconContainer.vue'
import CommonDialog from '@/components/CommonDialog.vue'

const router = useRouter()

const questions = messageQue.items
const currentIndex = ref(0)
const selectedAnswers = Array(questions.length)

const displayCurrentIndex = computed(() => currentIndex.value + 1)
const currentQuestion = computed(() => questions[currentIndex.value])
const hasNextQuestion = computed(() => displayCurrentIndex.value < questions.length)
const hasPrevQuestion = computed(() => currentIndex.value)

const isCompleted = ref(false)
const dialog = ref(false)
const isSuspend = ref(false)

let tmpDestinationPath = '' // 離脱確認ダイアログの遷移先

onBeforeRouteLeave((to, from, next) => {
  if (isCompleted.value || isSuspend.value || !messageQue.isLimit) {
    next()
  } else {
    tmpDestinationPath = to.fullPath
    dialog.value = true
  }
})

const onPrevClicked = () => {
  currentIndex.value--
}
const onNextClicked = () => {
  currentIndex.value++
}
const onSubmitClicked = () => {
  isCompleted.value = true
}
const onSuspendClicked = () => {
  isSuspend.value = true
  router.push(tmpDestinationPath)
}
const storeAnswers = (index, result) => {
  selectedAnswers[index] = result
}
onMounted(() => {
  usePageDataStore().update({
    headerType: 'back',
  })
})
</script>

<template>
  <PageInner>
    <div class="message-form" v-if="!isCompleted">
      <div class="message-form__head">
        <span class="message-form__title">{{ messageQue.title }}</span>
        <span class="message-form__supplement-text">{{ messageQue.repletion }}</span>
        <span class="message-form__anonymous" v-if="messageQue.isAnonymous">
          これは匿名アンケートに設定されています。<br />
          誰が何を回答したかは、集計者に表示されません。
        </span>
      </div>
      <div class="message-form__count">{{ displayCurrentIndex }}/{{ questions.length }}</div>
      <div class="message-form__body">
        <div class="message-form__required" v-if="currentQuestion.isReq">
          <span class="message-form__label">必須</span>
        </div>
        <div class="message-form__question">{{ currentQuestion.question }}</div>
        <div class="message-form__form">
          <template v-for="(question, index) in questions" :key="index">
            <HealthCheckItem
              v-show="index === currentIndex"
              :pattern="question.pattern"
              :has-freearea="question.hasFreearea"
              :choices="question.choices"
              :answer="question.done"
              :is-disabled="!messageQue.isLimit"
              title=""
              @change-result="result => storeAnswers(index, result)"
            />
          </template>
        </div>
      </div>
      <div class="message-form__footer">
        <ButtonContainer
          type="outlined"
          label="前へ"
          class="flex-1-1-100"
          :is-disabled="!hasPrevQuestion"
          @click="onPrevClicked"
        />
        <ButtonContainer
          v-if="!hasNextQuestion"
          type="elevated"
          label="回答する"
          class="flex-1-1-100"
          @click="onSubmitClicked"
          :is-disabled="!hasNextQuestion && !messageQue.isLimit"
        />
        <ButtonContainer v-else type="outlined" label="次へ" class="flex-1-1-100" @click="onNextClicked" />
      </div>
    </div>

    <div class="completed" v-else>
      <div class="completed__wrap">
        <div class="completed__icon">
          <IconContainer type="check" size="24" color="white" />
        </div>
        <p class="completed__description">回答が完了しました</p>
      </div>
      <RouterLink to="/message">
        <ButtonContainer type="outlined" label="ホームへ戻る" class="w-100" />
      </RouterLink>
    </div>
  </PageInner>

  <CommonDialog title="回答を中断しますか？" v-model="dialog">
    <div class="dialog-inner">
      <p class="dialog-inner__message">入力内容は破棄されます。</p>
      <div class="dialog-inner__button-area">
        <ButtonContainer class="dialog-inner__button" label="キャンセル" type="outlined" @click="dialog = false" />
        <ButtonContainer class="dialog-inner__button" label="中断する" @click="onSuspendClicked" />
      </div>
    </div>
  </CommonDialog>
</template>

<style lang="scss" scoped>
.message-form {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: $color-gray-900-primary;
  .message-form__head {
    display: grid;
    gap: 8px 0;
    padding: 16px;
    border-bottom: 1px solid $color-gray-300-disabled;
    .message-form__title {
      @include font-title-small-2;
    }
    .message-form__supplement-text {
      @include font-body-small;
    }
    .message-form__anonymous {
      @include font-label-small;
      color: $color-attention;
    }
  }
  .message-form__count {
    padding: 12px 16px;
    @include font-title-small;
  }
  .message-form__body {
    display: flex;
    flex-direction: column;
    flex: 1 0 auto;
    padding: 16px;
    gap: 8px 0;
    border-bottom: 1px solid $color-gray-300-disabled;
    .message-form__label {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 4px;
      @include font-label-small-2;
      color: $color-white;
      background-color: $color-attention;
    }
    .message-form__question {
      @include font-body-small-2;
    }
  }
  .message-form__footer {
    display: flex;
    padding: 16px 8px;
    gap: 0 16px;
  }
}
.completed {
  padding: 0 16px;
  .completed__wrap {
    display: grid;
    place-items: center;
    gap: 8px 0;
    padding: 56px 0;
    .completed__icon {
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border-radius: 100%;
      background-color: $color-success;
    }
    .completed__description {
      @include font-title-small-2;
      color: $color-success;
    }
  }
}
.dialog-inner {
  padding: 8px 16px 16px;
  .dialog-inner__button-area {
    display: flex;
    gap: 0 16px;
    margin-top: 40px;
    .dialog-inner__button {
      flex: 1 1 50%;
    }
  }
}
</style>
