import type { ImageSourcePropType } from 'react-native';

import type { ConsoleId, GameMetricIconId, SpecIconId } from './consolesContent';

export interface ConsoleVisualConfig {
  themeColor: string;
  consoleImage: ImageSourcePropType;
  tabIcon: ImageSourcePropType;
}

export const CONSOLE_VISUALS: Record<ConsoleId, ConsoleVisualConfig> = {
  xbox: {
    themeColor: '#107C10',
    consoleImage: require('../../assets/consoles/xbox.jpg'),
    tabIcon: require('../../assets/icons/tabs/xbox.png'),
  },
  playstation: {
    themeColor: '#0022EE',
    consoleImage: require('../../assets/consoles/ps1.jpg'),
    tabIcon: require('../../assets/icons/tabs/playstation.png'),
  },
  nintendo: {
    themeColor: '#D90416',
    consoleImage: require('../../assets/consoles/nes.jpg'),
    tabIcon: require('../../assets/icons/tabs/nintendo.png'),
  },
};

export const SPEC_ICONS: Record<SpecIconId, ImageSourcePropType> = {
  cpu: require('../../assets/icons/specs/cpu.png'),
  gpu: require('../../assets/icons/specs/gpu.png'),
  ram: require('../../assets/icons/specs/ram.png'),
  hdd: require('../../assets/icons/specs/hdd.png'),
};

export const GAME_METRIC_ICONS: Record<GameMetricIconId, ImageSourcePropType> = {
  sales: require('../../assets/icons/game/sales.png'),
  revenue: require('../../assets/icons/game/revenue.png'),
  approval: require('../../assets/icons/game/approval.png'),
  remake: require('../../assets/icons/game/remake.png'),
};
