import { Loader } from '@/shared/ui/loader/loader';
import {
	UploadedFile,
	useFileUploadController,
} from '@/shared/ui/uploader/hooks/use-file-upload-controller';
import { UploaderLabel } from '@/shared/ui/uploader/uploader-label';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { StyleProp, View, ViewProps } from 'react-native';
import * as DocumentPicker from 'expo-document-picker'
type UploaderProps = {
	title?: string;
	isDisabled?: boolean;
	accept?: string;
	fileCategory: string;
	icon?: React.ReactNode;
	isMultiple?: boolean;
	clearPreviousFiles?: boolean;
	onFilesChange?: (data: any) => void;
	style?: StyleProp<ViewProps>;
};

export const Uploader = ({
	title = 'Добавить документ',
	isDisabled = false,
	accept = '',
	fileCategory,
	icon = <Ionicons name='document' />,
	isMultiple = false,
	clearPreviousFiles = false,
	style,
	onFilesChange,
}: UploaderProps) => {
	const { uploadedFiles, isLoading, handleFileChange, clearFiles } =
		useFileUploadController(fileCategory);

	const prevFilesRef = useRef<UploadedFile[]>([]);
	const isInitialMount = useRef(true);

	useEffect(() => {
		if (isInitialMount.current) {
			isInitialMount.current = false;
			return;
		}

		if (onFilesChange && !arraysEqual(uploadedFiles, prevFilesRef.current)) {
			onFilesChange(uploadedFiles);
			prevFilesRef.current = uploadedFiles;
		}
	}, [uploadedFiles, onFilesChange]);

	const arraysEqual = (a: UploadedFile[], b: UploadedFile[]) => {
		if (a.length !== b.length) {
			return false;
		}
		return a.every(
			(file: UploadedFile, index) => file.file_id === b[index]?.file_id,
		);
	};

	const handleFileChangeWithClear = (
		files: DocumentPicker.DocumentPickerAsset[]
	) => {
		if (clearPreviousFiles) {
			clearFiles();
		}
		handleFileChange(files);

	};

	return (
		<View>
			{isLoading && <Loader />}
			<UploaderLabel
				title={title}
				icon={icon}
				isDisabled={isDisabled}
				handleFileChange={handleFileChangeWithClear}
				isMultiple={isMultiple}
				accept={accept}
			/>
		</View>
	);
};
