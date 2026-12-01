import {useState} from 'react';
import {useNavigate} from 'react-router';
import useForm from '../hooks/formHooks';
import {useFile} from '../hooks/apiHooks';
import {useMedia} from '../hooks/apiHooks';

const Upload = () => {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const initValues = {
    title: '',
    description: '',
  };

  const {postFile} = useFile();
  const {postMedia} = useMedia();

  const doUpload = async (FormData) => {
    const token = localStorage.getItem('token');

    try {
      console.log('File:', file);
      console.log('FormData', FormData);
      const fileResponse = await postFile(file, token);
      console.log('APIVASTAUS koko', fileResponse);
      console.log('APIVASTAUS data', fileResponse.fileData.data);

      const mediaResponse = await postMedia(
        fileResponse.fileData.data,
        FormData,
        token,
      );
      console.log(mediaResponse);
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doUpload,
    initValues,
  );

  return (
    <section className="mx-auto w-full max-w-2xl rounded-2xl border border-[color:var(--border)] bg-[var(--bg)] p-6 text-left shadow-[var(--shadow)] sm:p-8">
      <h1 className="mb-6 text-3xl font-semibold tracking-normal text-[color:var(--text-h)]">
        Upload media
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="space-y-5">
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-[color:var(--text-h)]"
              htmlFor="title"
            >
              Title
            </label>
            <input
              className="w-full rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              name="title"
              type="text"
              id="title"
              onChange={handleInputChange}
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-[color:var(--text-h)]"
              htmlFor="description"
            >
              Description
            </label>
            <textarea
              className="w-full resize-y rounded-lg border border-[color:var(--border)] bg-[var(--bg)] px-3 py-2.5 text-[color:var(--text-h)] outline-none transition focus:border-[color:var(--accent)] focus:ring-2 focus:ring-[var(--accent-bg)]"
              name="description"
              rows={5}
              id="description"
              onChange={handleInputChange}
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="block text-sm font-medium text-[color:var(--text-h)]"
              htmlFor="file"
            >
              File
            </label>
            <input
              className="block w-full cursor-pointer rounded-lg border border-[color:var(--border)] bg-[var(--bg)] p-2 text-sm text-[color:var(--text)] file:mr-3 file:rounded-md file:border-0 file:bg-[var(--accent-bg)] file:px-3 file:py-2 file:font-semibold file:text-[color:var(--text-h)]"
              name="file"
              type="file"
              id="file"
              accept="image/*, video/*"
              onChange={handleFileChange}
            />
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end">
          <img
            className="h-48 w-48 rounded-xl border border-[color:var(--border)] bg-[var(--accent-bg)] object-contain"
            src={
              file
                ? URL.createObjectURL(file)
                : 'https://placehold.co/200?text=Choose+image'
            }
            alt="File preview"
            width="200"
          />
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--accent)] px-5 py-2.5 font-semibold text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
            type="submit"
            disabled={!file || inputs.title.length <= 3}
          >
            Upload media
          </button>
        </div>
      </form>
    </section>
  );
};

export default Upload;
