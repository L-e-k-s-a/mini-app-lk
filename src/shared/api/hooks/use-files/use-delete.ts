import { gql, useMutation } from '@apollo/client';

type RemoveFileMutationResponse = {
	removeFile:
		| {
				result: boolean;
		  }
		| {
				message: string;
		  };
};

const REMOVE_FILE_MUTATION = gql(`
  mutation RemoveFile($fileId: String!) {
      removeFile(fileId: $fileId) {
        ... on RemoveFileResult {
          ... on RemoveFile {
            result
          }
          ... on InvalidArgumentError {
            message
          }
          ... on InvalidArgumentError {
            message
          }
        }
      }
    }
`);

export const useDelete = () => {
	const [removeFile, { loading, error, data }] =
		useMutation<RemoveFileMutationResponse>(REMOVE_FILE_MUTATION);

	const handleRemoveFile = async (fileId: string) => {
		try {
			await removeFile({ variables: { fileId } });
		} catch (error) {
			console.error(error);
		}
	};

	return { removeFile: handleRemoveFile, loading, error, data };
};
