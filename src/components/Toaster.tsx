import { Toaster } from 'sonner-native';
import {
  DANGER,
  DANGER_LIGHT,
  INFO,
  INFO_LIGHT,
  SUCCESS,
  SUCCESS_LIGHT,
} from '../constants/common/colors';

const ToasterComponent = () => {
  return (
    <Toaster
      position="top-center"
      richColors
      toastOptions={{
        success: {
          backgroundColor: SUCCESS_LIGHT,
          borderColor: SUCCESS,
          borderLeftColor: SUCCESS,
        },

        error: {
          backgroundColor: DANGER_LIGHT,
          borderColor: DANGER,
          borderLeftWidth: 4,
          borderLeftColor: DANGER,
        },

        info: {
          backgroundColor: INFO_LIGHT,
          borderColor: INFO,
          borderLeftWidth: 4,
          borderLeftColor: INFO,
        },
      }}
    />
  );
};

export default ToasterComponent;
