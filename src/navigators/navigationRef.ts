import { createNavigationContainerRef } from '@react-navigation/native';

import type { ApplicationStackParamList } from '@/types/navigation';

export const navigationRef =
  createNavigationContainerRef<ApplicationStackParamList>();
