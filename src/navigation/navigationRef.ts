import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from './AppNavigator';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

// Overload signatures
export function navigate<T extends keyof RootStackParamList>(
  screen: T
): void;

export function navigate<T extends keyof RootStackParamList>(
  screen: T,
  params: RootStackParamList[T]
): void;

// Implementation
export function navigate<T extends keyof RootStackParamList>(
  screen: T,
  params?: RootStackParamList[T]
) {
  if (navigationRef.isReady()) {
    // @ts-ignore – React Navigation internal typing quirk
    navigationRef.navigate(screen, params);
  }
}
