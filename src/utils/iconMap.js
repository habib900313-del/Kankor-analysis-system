import React from 'react';
import {
  HiOutlineAcademicCap,
  HiOutlineArrowDownTray,
  HiOutlineArrowTrendingDown,
  HiOutlineArrowTrendingUp,
  HiOutlineBell,
  HiOutlineBolt,
  HiOutlineBuildingLibrary,
  HiOutlineCalendarDays,
  HiOutlineChartBar,
  HiOutlineCheckCircle,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClock,
  HiOutlineCog6Tooth,
  HiOutlineClipboardDocumentList,
  HiOutlineMagnifyingGlass,
  HiOutlineMap,
  HiOutlineGlobeAlt,
  HiOutlineUser,
  HiOutlineUsers,
  HiOutlineXCircle,
} from 'react-icons/hi2';

const ICON_MAP = {
  '📊': HiOutlineChartBar,
  '👥': HiOutlineUsers,
  '✅': HiOutlineCheckCircle,
  '❌': HiOutlineXCircle,
  '📈': HiOutlineArrowTrendingUp,
  '📉': HiOutlineArrowTrendingDown,
  '🗺️': HiOutlineMap,
  '🌍': HiOutlineGlobeAlt,
  '🏛️': HiOutlineBuildingLibrary,
  '🏫': HiOutlineAcademicCap,
  '🎓': HiOutlineAcademicCap,
  '📅': HiOutlineCalendarDays,
  '🔍': HiOutlineMagnifyingGlass,
  '📋': HiOutlineClipboardDocumentList,
  '⚙️': HiOutlineCog6Tooth,
  '💬': HiOutlineChatBubbleLeftRight,
  '🔔': HiOutlineBell,
  '🕐': HiOutlineClock,
  '📥': HiOutlineArrowDownTray,
  '⚡': HiOutlineBolt,
  '👨': HiOutlineUser,
  '👩': HiOutlineUser,
};

export const resolveIcon = (icon) => {
  if (React.isValidElement(icon)) {
    return () => icon;
  }

  if (typeof icon === 'function') {
    return icon;
  }

  if (typeof icon === 'string' && ICON_MAP[icon]) {
    return ICON_MAP[icon];
  }

  return HiOutlineChartBar;
};
