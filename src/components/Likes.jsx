import {useCallback, useEffect, useRef, useState} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({media_id}) => {
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [isLoadingUserLike, setIsLoadingUserLike] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const updateInProgress = useRef(false);

  const {getLikeCountByMediaId, getLikeByUser, postLike, deleteLike} =
    useLike();
  const {user} = useUserContext();
  const token = user ? localStorage.getItem('token') : null;
  const isLoggedIn = Boolean(user && token);

  const refreshLikeCount = useCallback(async () => {
    const response = await getLikeCountByMediaId(media_id);
    setLikeCount(response.count);
  }, [getLikeCountByMediaId, media_id]);

  useEffect(() => {
    let isActive = true;

    const loadLikeCount = async () => {
      try {
        const response = await getLikeCountByMediaId(media_id);
        if (isActive) {
          setLikeCount(response.count);
        }
      } catch (error) {
        console.error('Unable to load media like count:', error);
      }
    };

    loadLikeCount();
    return () => {
      isActive = false;
    };
  }, [getLikeCountByMediaId, media_id]);

  useEffect(() => {
    let isActive = true;

    const loadUserLike = async () => {
      setIsLoadingUserLike(true);
      if (!user || !token) {
        setUserLike(null);
        setIsLoadingUserLike(false);
        return;
      }

      try {
        const response = await getLikeByUser(media_id, token);
        if (isActive) {
          setUserLike(response);
        }
      } catch (error) {
        console.error('Unable to load the current user media like:', error);
      } finally {
        if (isActive) {
          setIsLoadingUserLike(false);
        }
      }
    };

    loadUserLike();
    return () => {
      isActive = false;
    };
  }, [getLikeByUser, media_id, token, user]);

  const handleClick = async () => {
    if (!isLoggedIn || !token || isLoadingUserLike || updateInProgress.current) {
      return;
    }

    updateInProgress.current = true;
    setIsUpdating(true);
    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        await postLike(media_id, token);
        const response = await getLikeByUser(media_id, token);
        setUserLike(response);
      }
      await refreshLikeCount();
    } catch (error) {
      console.error('Unable to update media like:', error);
    } finally {
      updateInProgress.current = false;
      setIsUpdating(false);
    }
  };

  return (
    <div className="my-3 flex items-center gap-3">
      <button
        type="button"
        aria-pressed={Boolean(userLike)}
        disabled={!isLoggedIn || isLoadingUserLike || isUpdating}
        onClick={handleClick}
        className="inline-flex items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {userLike ? 'Liked' : 'Like'}
      </button>
      <span aria-live="polite" className="text-sm text-[color:var(--text)]">
        {likeCount} {likeCount === 1 ? 'like' : 'likes'}
      </span>
    </div>
  );
};

export default Likes;
