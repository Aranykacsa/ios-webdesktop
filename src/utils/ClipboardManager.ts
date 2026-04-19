import Clipboard from '@react-native-clipboard/clipboard';

export const copyToClipboard = (text: string) => {
  Clipboard.setString(text);
};

export const getFromClipboard = async (): Promise<string> => {
  return await Clipboard.getString();
};
