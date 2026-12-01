import {Link, useNavigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const mediaActionClassName =
  'inline-flex cursor-pointer items-center justify-center rounded-md border border-[color:var(--accent-border)] bg-[var(--bg)] px-3 py-1 text-sm font-semibold text-[color:var(--text-h)] no-underline transition hover:bg-[var(--accent-bg)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)]';

const MediaRow = ({
  item,
  selectedItem,
  setSelectedItem,
  deleteMedia,
  modifyMedia,
}) => {
  const {user} = useUserContext();
  const navigate = useNavigate();
  const canManageMedia =
    user &&
    (user.level_name?.toLowerCase() === 'admin' ||
      user.user_id === item.user_id);

  const handleDelete = async (event) => {
    event.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Missing authentication token.');
      }
      await deleteMedia(item.media_id, token);
      navigate(0);
    } catch (error) {
      console.error('Failed to delete media item:', error);
    }
  };

  const handleModify = async (event) => {
    event.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Missing authentication token.');
      }
      await modifyMedia(item.media_id, item, token);
      navigate(0);
    } catch (error) {
      console.error('Failed to modify media item:', error);
    }
  };

  return (
    <tr onClick={() => setSelectedItem(item)}>
      <td>
        <button
          className="thumbnail-button"
          type="button"
          aria-pressed={selectedItem?.media_id === item.media_id}
          onClick={(event) => {
            event.stopPropagation();
            setSelectedItem(item);
          }}
        >
          <img src={item.thumbnail} alt={item.title} />
        </button>
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{item.username}</td>
      <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td>
        <Link className={mediaActionClassName} to="/single" state={item}>
          Display
        </Link>{' '}
        {canManageMedia && (
          <>
            <button
              className={mediaActionClassName}
              type="button"
              onClick={handleModify}
            >
              Modify
            </button>
            <button
              className={mediaActionClassName}
              type="button"
              onClick={handleDelete}
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

export default MediaRow;
