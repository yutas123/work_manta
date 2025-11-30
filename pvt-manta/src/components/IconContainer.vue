<script>
export const ICON_TYPES = [
  'add',
  'arrowBottom',
  'arrowLeft',
  'arrowRight',
  'arrowTop',
  'arrowClosed',
  'arrowOpen',
  'attention',
  'back',
  'calendar',
  'check',
  'close',
  'copy',
  'error',
  'eyeClosed',
  'eyeOpened',
  'language',
  'link',
  'mail',
  'menu',
  'navContact',
  'navHome',
  'navLife',
  'navRoom',
  'okFilled',
  'openInNew',
  'pageLinkBottom',
  'pageLinkTop',
  'pen',
  'person',
  'res',
  'search',
  'spana',
  'starFilled',
  'starOutline',
  'tag',
  'trash',
  'line',
]
</script>

<script setup>
import { defineProps, computed } from 'vue'
import AddIcon from '@/assets/images/add.svg?component'
import ArrowBottomIcon from '@/assets/images/arrow_bottom.svg?component'
import ArrowLeftIcon from '@/assets/images/arrow_left.svg?component'
import ArrowRightIcon from '@/assets/images/arrow_right.svg?component'
import ArrowTopIcon from '@/assets/images/arrow_top.svg?component'
import ArrowClosedIcon from '@/assets/images/arrow_closed.svg?component'
import ArrowOpenIcon from '@/assets/images/arrow_open.svg?component'
import AttentionIcon from '@/assets/images/attention.svg?component'
import BackIcon from '@/assets/images/back.svg?component'
import CalendarIcon from '@/assets/images/calendar.svg?component'
import CheckIcon from '@/assets/images/check.svg?component'
import CloseIcon from '@/assets/images/close.svg?component'
import CopyIcon from '@/assets/images/copy.svg?component'
import ErrorIcon from '@/assets/images/error.svg?component'
import EyeClosedIcon from '@/assets/images/eye_closed.svg?component'
import EyeOpenedIcon from '@/assets/images/eye_opened.svg?component'
import LanguageIcon from '@/assets/images/language.svg?component'
import LinkIcon from '@/assets/images/link.svg?component'
import MailIcon from '@/assets/images/mail.svg?component'
import MenuIcon from '@/assets/images/menu.svg?component'
import NavContactIcon from '@/assets/images/nav_contact.svg?component'
import NavHomeIcon from '@/assets/images/nav_home.svg?component'
import NavLifeIcon from '@/assets/images/nav_life.svg?component'
import NavRoomIcon from '@/assets/images/nav_room.svg?component'
import OkFilledIcon from '@/assets/images/ok_filled.svg?component'
import OpenInNewIcon from '@/assets/images/open_in_new.svg?component'
import PageLinkBottomIcon from '@/assets/images/page_link_bottom.svg?component'
import PageLinkTopIcon from '@/assets/images/page_link_top.svg?component'
import PenIcon from '@/assets/images/pen.svg?component'
import PersonIcon from '@/assets/images/person.svg?component'
import ResIcon from '@/assets/images/res.svg?component'
import SearchIcon from '@/assets/images/search.svg?component'
import SpanaIcon from '@/assets/images/spana.svg?component'
import StarFilledIcon from '@/assets/images/star_filled.svg?component'
import StarOutlineIcon from '@/assets/images/star_outline.svg?component'
import TagIcon from '@/assets/images/tag.svg?component'
import TrashIcon from '@/assets/images/trash.svg?component'
import LINEIcon from './LINEIcon.vue'

const props = defineProps({
  type: {
    type: String,
    required: true,
    validator: val => ICON_TYPES.includes(val),
  },
  color: {
    type: String,
    default: 'primary',
  },
})

const icons = {
  add: AddIcon,
  arrowBottom: ArrowBottomIcon,
  arrowLeft: ArrowLeftIcon,
  arrowRight: ArrowRightIcon,
  arrowTop: ArrowTopIcon,
  arrowClosed: ArrowClosedIcon,
  arrowOpen: ArrowOpenIcon,
  attention: AttentionIcon,
  back: BackIcon,
  calendar: CalendarIcon,
  check: CheckIcon,
  close: CloseIcon,
  copy: CopyIcon,
  error: ErrorIcon,
  eyeClosed: EyeClosedIcon,
  eyeOpened: EyeOpenedIcon,
  language: LanguageIcon,
  link: LinkIcon,
  mail: MailIcon,
  menu: MenuIcon,
  navContact: NavContactIcon,
  navHome: NavHomeIcon,
  navLife: NavLifeIcon,
  navRoom: NavRoomIcon,
  okFilled: OkFilledIcon,
  openInNew: OpenInNewIcon,
  pageLinkBottom: PageLinkBottomIcon,
  pageLinkTop: PageLinkTopIcon,
  pen: PenIcon,
  person: PersonIcon,
  res: ResIcon,
  search: SearchIcon,
  spana: SpanaIcon,
  starFilled: StarFilledIcon,
  starOutline: StarOutlineIcon,
  tag: TagIcon,
  trash: TrashIcon,
  line: LINEIcon,
}

const svgIcon = computed(() => icons[props.type])
</script>

<template>
  <v-icon :color="props.color" :size="props.type === 'line' ? 'large' : 'default'">
    <svgIcon class="w-100" />
  </v-icon>
</template>
