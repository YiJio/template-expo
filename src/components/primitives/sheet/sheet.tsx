// bottom sheet that sizes itself to its content
// usage: const ref = useRef<SheetRef>(null); ref.current?.present(); ref.current?.dismiss();
// packages
import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import type { Ref } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
// hooks
import { useTheme } from '@/hooks/use-theme';
// styles
import { styles } from './styles';

export type SheetRef = BottomSheetModal;

const Backdrop = (props: BottomSheetBackdropProps) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />;

export const Sheet = ({ ref, children }: { ref: Ref<SheetRef>; children: React.ReactNode }) => {
	const theme = useTheme();
	const insets = useSafeAreaInsets();

	return (
		<BottomSheetModal
			ref={ref}
			backdropComponent={Backdrop}
			backgroundStyle={{ backgroundColor: theme.surface }}
			handleIndicatorStyle={{ backgroundColor: theme.textSecondary }}
			keyboardBlurBehavior='restore'
		>
			<BottomSheetView style={[styles.content, { paddingBottom: insets.bottom + 16 }]}>{children}</BottomSheetView>
		</BottomSheetModal>
	);
};
