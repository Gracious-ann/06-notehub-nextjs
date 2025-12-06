import {
  dehydrate,
  HydrationBoundary,
  //   keepPreviousData,
  QueryClient,
  //   useQuery,
} from '@tanstack/react-query';
// import css from './page.module.css';
import { fetchNotes } from '@/lib/api';
// import { useState } from 'react';
// import NoteList from '@/components/NoteList/NoteList';
// import Pagination from '@/components/Pagination/Pagination';
// import NoteForm from '@/components/NoteForm/NoteForm';
// import Modal from '@/components/Modal/Modal';
// import SearchBox from '@/components/SearchBox/SearchBox';
// import { useDebouncedCallback } from 'use-debounce';
import NotesClient from './Notes.client';
// import Loader from '@/components/Loader/Loader';
// import ErrorMessageBox from '@/components/ErrorMessageBox/ErrorMessageBox';

const Notes = async () => {
  const queryClient = new QueryClient();

  const currentPage = 1;
  const searchText = '';
  try {
    await queryClient.prefetchQuery({
      queryKey: ['notes', currentPage, searchText],
      queryFn: () => fetchNotes(searchText, currentPage),
    });
  } catch (error) {
    throw error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
};

export default Notes;

//   const [searchText, setSearchText] = useState('');
//   const [inputValue, setInputValue] = useState('');
//   const [currentPage, setCurrentPage] = useState<number>(1);

//   const { data, isLoading, isError } = useQuery({
//     queryKey: ['notes', currentPage, searchText],
//     queryFn: () => fetchNotes(searchText, currentPage),
//     enabled: true,
//     placeholderData: keepPreviousData,
//   });

//   const totalPages = data?.totalPages ?? 0;

//   const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

//   const debouncedSearch = useDebouncedCallback((text: string) => {
//     setSearchText(text);
//     setCurrentPage(1);
//   }, 1000);

//   return;
// (
// <div className={css.app}>
//   <header className={css.toolbar}>
//     <button
//       onClick={openModal}
//       className={css.button}
//     >
//       Create note +
//     </button>
//     {
//       <SearchBox
//         value={inputValue}
//         onSearch={value => {
//           setInputValue(value);
//           debouncedSearch(value);
//         }}
//       />
//     }
//     {/* {isLoading && <Loader />}
//     {isError && <ErrorMessageBox />} */}
//     {totalPages > 1 && (
//       <Pagination
//         totalPage={totalPages}
//         onPageChange={setCurrentPage}
//         currentPage={currentPage}
//       />
//     )}
//     {isModalOpen && (
//       <Modal onCancel={closeModal}>
//         <NoteForm onCancel={closeModal} />
//       </Modal>
//     )}
//   </header>
//   {data && data.notes.length > 0 && <NoteList notes={data.notes} />}
//     </div>
//   );
// }

// export default Notes;
