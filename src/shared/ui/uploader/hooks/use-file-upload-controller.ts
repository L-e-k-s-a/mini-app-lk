import { useDelete } from '@/shared/api/hooks/use-files/use-delete';
import { useFileUploadConfirmation } from '@/shared/api/hooks/use-files/use-file-upload-confirmation';
import { useUpload } from '@/shared/api/hooks/use-files/use-upload';
import * as DocumentPicker from 'expo-document-picker';
import { useState } from 'react';
export type UploadedFile = {
	file_name: string;
	file_id: string;
};

export const useFileUploadController = (fileCategory: string) => {
	const { handleFileUpload, loading: fileLoading } = useUpload();
	const { removeFile } = useDelete();
	const { confirmFileUpload } = useFileUploadConfirmation();
	const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
	const [isLoading, setIsLoading] = useState(false);

	const handleFileChange = (files: DocumentPicker.DocumentPickerAsset[]) => {
		const selectedFiles = Array.isArray(files) ? files : [];

		if (selectedFiles.length > 0) {
			setIsLoading(true);
			const uploadPromises = selectedFiles.map(async (file) => {
				const fileType = file.mimeType || 'application/octet-stream';
				const newFileId = await handleFileUpload(file, {
					fileCategory,
					fileName: file.name,
					fileType: fileType,
				});
				if (newFileId) {
					confirmFileUpload(newFileId);
					return { file_name: file.name, file_id: newFileId };
				}
				return null;
			});

			Promise.all(uploadPromises)
				.then((newFiles) => {
					setUploadedFiles((prev) => {
						const existingFileIds = new Set(prev.map((f) => f.file_id));
						const uniqueNewFiles = newFiles.filter(
							(file): file is UploadedFile =>
								file !== null && !existingFileIds.has(file.file_id),
						);
						return [...prev, ...uniqueNewFiles];
					});
				})
				.catch(console.error)
				.finally(() => setIsLoading(false));
		}
	};

	const handleDelete = (uploadId: string) => {
		removeFile(uploadId);
		setUploadedFiles((prev) =>
			prev.filter((f: { file_id: string }) => f.file_id !== uploadId),
		);
	};

	const clearFiles = () => {
		setUploadedFiles([]);
	};

	return {
		uploadedFiles,
		isLoading: fileLoading || isLoading,
		handleFileChange,
		handleDelete,
		clearFiles,
	};
};
