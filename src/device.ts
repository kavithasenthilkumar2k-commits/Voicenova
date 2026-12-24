// Native implementations. Metro selects device.web.ts for Chrome.
export {Alert} from 'react-native';
import * as Speech from 'expo-speech';
import * as Contacts from 'expo-contacts';
import * as ImagePicker from 'expo-image-picker';
import * as Notifications from 'expo-notifications';
import * as SecureStore from 'expo-secure-store';
import * as FS from 'expo-file-system/legacy';
export {Speech,Contacts,ImagePicker,Notifications,SecureStore,FS};
export {AudioModule,RecordingPresets,setAudioModeAsync,useAudioRecorder,useAudioPlayer} from 'expo-audio';
export {ExpoSpeechRecognitionModule,useSpeechRecognitionEvent} from 'expo-speech-recognition';
