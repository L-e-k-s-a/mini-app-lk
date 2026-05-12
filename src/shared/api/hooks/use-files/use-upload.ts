import { gql, useMutation } from '@apollo/client';
import * as DocumentPicker from 'expo-document-picker';
type InputFile = {
	fileCategory: string;
	fileName: string;
	fileType: string;
};

type PresignedUploadUrl = {
	__typename: string;
	fileId: string;
	url: string;
	message?: string;
};

type InvalidArgumentError = {
	__typename: string;
	message: string;
};

type GetPresignedUploadURL = {
	getPresignedUploadURL: PresignedUploadUrl | InvalidArgumentError;
};

const GET_UPLOAD_URL = gql(`
  mutation GetUploadUrl($inputFile: InputFile!){
    getPresignedUploadURL(inputFile: $inputFile){
      ... on InvalidArgumentError{
        __typename
        message
      }

      ... on PresignedUploadUrl{
        __typename
        fileId
        url
      }
    }
  }  
`);

function isPresignedUploadUrl(
	value: PresignedUploadUrl | InvalidArgumentError,
): value is PresignedUploadUrl {
	return value.__typename === 'PresignedUploadUrl';
}

function isInvalidArgumentError(
	value: PresignedUploadUrl | InvalidArgumentError,
): value is InvalidArgumentError {
	return value.__typename === 'InvalidArgumentError';
}

export const useUpload = () => {
	const [uploadFile, { loading, error }] =
		useMutation<GetPresignedUploadURL>(GET_UPLOAD_URL);
	const handleFileUpload = async (
		file: DocumentPicker.DocumentPickerAsset,
		inputFile: InputFile,
	) => {
		try {
			const response = await uploadFile({
				variables: {
					inputFile: inputFile,
				},
			});

			if (response.data) {
				const presignedUploadUrl = response.data.getPresignedUploadURL;

				if (isPresignedUploadUrl(presignedUploadUrl)) {
					const { fileId, url } = presignedUploadUrl;

					const fileResponse = await fetch(file.uri);
					const blob = await fileResponse.blob();

					const uploadResponse = await fetch(url, {
						method: 'PUT',
						body: blob,
						headers: {
							'Content-Type': file.mimeType || 'application/octet-stream',
						},
					});

					if(uploadResponse.ok){
						return fileId;
					}else{
						 console.error('Upload failed with status:', uploadResponse.status);
					}

				} else if (isInvalidArgumentError(presignedUploadUrl)) {
					console.error(
						'Ошибка при получении пресайнед URL:',
						//add toast
						presignedUploadUrl?.message,
					);
				}
			}
		} catch (error: any) {
			// TODO Добавить логер
			console.error('Ошибка при загрузке файла:', error.message);
			//add toast
		}
	};
	return {
		handleFileUpload,
		loading,
		error,
	};
};
