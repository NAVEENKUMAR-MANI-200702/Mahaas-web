import axios from 'axios';
import { SERVER_URL } from 'Static/Constant';
// import sessionStore from '../stores/SessionStore';

const URLS = {
  loginValidation: `${SERVER_URL}/ping/member/isLoggedIn`,
};

const MakeApiCall = async (config, setCancelToken) => {
  const { CancelToken } = axios;

  config.method = config.method || 'GET';
  config.headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
  config.withCredentials = true;

  if (setCancelToken) {
    const source = CancelToken.source();
    config.cancelToken = source.token;
    setCancelToken(source);
  }

  try {
    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log('Request canceled:', error.message);
      throw error;
    }

    console.error('API Call Error:', error);

    if (error.response?.status === 401) {
      // sessionStore.openSessionTimeoutModal();
      return {
        success: false,
        message: 'Session expired. Redirecting to login...',
        status: 401,
        error,
      };
    }

    return {
      success: false,
      message: error.response?.data?.message || 'Something went wrong!',
      status: error.response?.status || 500,
      error,
    };
  }
};

export default MakeApiCall;
export { MakeApiCall, URLS };
