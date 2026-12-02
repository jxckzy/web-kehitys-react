import {useState, useEffect, useCallback} from 'react';
import {fetchData} from '../utils/fetchData';

const MEDIA_API = import.meta.env.VITE_MEDIA_API;
const AUTH_API = import.meta.env.VITE_AUTH_API;
const UPLOAD_API = import.meta.env.VITE_UPLOAD_SERVER;

/**
 * Custom hook for all media endpoint API functionalities
 *
 * @returns
 */
const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);
  useEffect(() => {
    const getMedia = async () => {
      // 1. haetaan ensin pelkkä mediadata
      const mediaFiles = await fetchData(MEDIA_API + '/media');
      // 2. lisätään jokaiselle mediatiedostolle username ominaisuus hakemalla
      // fetchillä auth apista jokaisen mediatiedoston omistaja user_id:n perusteella
      // yksi kerrallaan. Kun kaikki pyynnöt ovat valmistuneet, promise.all() kaikkien pyyntöjen
      // tulokset yhtenä taulukkona
      const mediaFilesWithUsernames = await Promise.all(
        mediaFiles.map(async (mediaFile) => {
          const user = await fetchData(
            `${AUTH_API}/users/${mediaFile.user_id}`,
          );
          return {...mediaFile, username: user.username};
        }),
      );
      // 3. asetaan datat stateen vasta kaikkien http-pyyntöjen onnistuttua
      setMediaArray(mediaFilesWithUsernames);
    };
    getMedia();
  }, []);

  const postMedia = async (file, inputs, token) => {
    const mediaData = {
      title: inputs.title,
      description: inputs.description,
      filename: file.filename,
      media_type: file.media_type,
      filesize: file.filesize,
    };

    console.log(mediaData);
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(mediaData),
    };

    const mediaResponse = await fetchData(MEDIA_API + '/media', fetchOptions);
    return mediaResponse;
  };

  const deleteMedia = async (mediaId, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    return await fetchData(`${MEDIA_API}/media/${mediaId}`, fetchOptions);
  };

  const modifyMedia = async (mediaId, media, token) => {
    const mediaData = {
      title: media.title,
      description: media.description,
      filename: media.filename,
      media_type: media.media_type,
      filesize: media.filesize,
    };
    const fetchOptions = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(mediaData),
    };

    return await fetchData(`${MEDIA_API}/media/${mediaId}`, fetchOptions);
  };

  return {mediaArray, postMedia, deleteMedia, modifyMedia};
};

/**
 * Auth/user endpoints
 */
const useUser = () => {
  const getUserInformation = async (userId) => {
    const user = await fetchData(`${AUTH_API}/users/${userId}`);
    return user;
  };

  const getUserByToken = useCallback(async (token) => {
    const result = await fetchData(`${AUTH_API}/users/token`, {
      headers: {Authorization: 'Bearer ' + token},
    });
    return result.user;
  }, []);

  const postRegistration = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const registrationResult = await fetchData(
      `${AUTH_API}/users`,
      fetchOptions,
    );
    return registrationResult;
  };

  return {getUserInformation, getUserByToken, postRegistration};
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(
      import.meta.env.VITE_AUTH_API + '/auth/login',
      fetchOptions,
    );
    return loginResult;
  };

  return postLogin;
};

const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);
    const fetchOptions = {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
      },
      body: formData,
    };

    const fileData = await fetchData(`${UPLOAD_API}/upload`, fetchOptions);
    return {fileData};
  };
  return {postFile};
};

const useLike = () => {
  const postLike = useCallback(async (media_id, token) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({media_id}),
    };

    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes',
      fetchOptions,
    );
  }, []);

  const deleteLike = useCallback(async (like_id, token) => {
    const fetchOptions = {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/' + like_id,
      fetchOptions,
    );
  }, []);

  const getLikeByUser = useCallback(async (media_id, token) => {
    const fetchOptions = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/bymedia/user/' + media_id,
      fetchOptions,
    );
  }, []);

  const getLikeCountByMediaId = useCallback(async (media_id) => {
    return await fetchData(
      import.meta.env.VITE_MEDIA_API + '/likes/count/' + media_id,
    );
  }, []);

  return {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser};
};

export {useMedia, useUser, useAuthentication, useFile, useLike};
