import { useState, useEffect } from "react";
import { getPosts, getUsers } from "../services/postsApi.js";
import {
  filterPosts,
  getTotalPages,
  paginatePosts,
  sortPosts,
} from "../utils/postHelpers.js";
import FiltersPanel from "./FiltersPanel.jsx";
import Pagination from "./Pagination.jsx";
import PostList from "./PostList.jsx";
import StatsPanel from "./StatsPanel.jsx";
import StatusMessage from "./StatusMessage.jsx";

export default function Component(){

  const  [posts, setPosts] = useState([])
  const  [users, setUsers] = useState([])
  const  [searchQuery, setSearchQuery] = useState('')
  const  [selectedUserId, setSelectedUserId] = useState("all")
  const  [sortType, setSortType] = useState("id-asc")
  const  [currentPage, setCurrentPage] = useState(1)
  const  [perPage, setPerPage] = useState(6)
  const  [isLoading, setIsLoading] = useState(false)
  const  [error, setError] = useState(null)
  const  [preparedPosts, setPreparedPosts] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [currentPosts, setCurrentPosts] = useState([])

useEffect(() => {
  // wrap the async call so useEffect doesn't directly return a Promise
  const runLoadData = async () => {
    await loadData();
  };
  runLoadData();
}, []); // run once on mount

const loadData = async () => {
  setIsLoading(true);

  try {
    const [postsData, usersData] = await Promise.all([getPosts(), getUsers()]);
    setPosts(postsData);
    setUsers(usersData);
  } catch (error) {
    setError(error.message);
  } finally {
    setIsLoading(false);
  }
};

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value)
    setCurrentPage(1)
  };

  const handleUserChange = (event) => {
    setSelectedUserId(event.target.value)
    setCurrentPage(1)
  };

  const handleSortChange = (event) => {
    setSortType(event.target.value)
    setCurrentPage(1)
  };

  const handlePerPageChange = (event) => {
    setPerPage(Number(event.target.value))
    setCurrentPage(1)
  };

  const handlePageChange = (page) => {
    setCurrentPage(page)
  };

  const handleNextPage = () => {
    // setPreparedPosts(getPreparedPosts())
    // setTotalPages(getTotalPages(preparedPosts.length, perPage))
    // setCurrentPage( Math.min(currentPage + 1, totalPages))
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePreviousPage = () => {
    setCurrentPage(Math.max(currentPage - 1, 1))
  };

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedUserId('all')
    setSortType('id-asc')
    setCurrentPage(1)
    setPerPage(6)
  };

  const getPreparedPosts = () => {
    const filteredPosts = filterPosts(posts, searchQuery, selectedUserId);
    return sortPosts(filteredPosts, sortType);
  };

    // setPreparedPosts(getPreparedPosts())
    // setCurrentPosts(paginatePosts(preparedPosts, currentPage, perPage))
    // setTotalPages(getTotalPages(preparedPosts.length, perPage))
      useEffect(() => {
    const prepared = getPreparedPosts();
    setPreparedPosts(prepared);
    setCurrentPosts(paginatePosts(prepared, currentPage, perPage));
    setTotalPages(getTotalPages(prepared.length, perPage));
  }, [posts, searchQuery, selectedUserId, sortType, currentPage, perPage]);

    return (
      <section className="dashboard">
        <div className="dashboard__top">
          <div>
            <p className="eyebrow">React task</p>
            <h2>Pagination with filters</h2>
          </div>
          <button className="button button--ghost" onClick={loadData}>
            Reload data
          </button>
        </div>

        <StatsPanel
          totalPosts={posts.length}
          visiblePosts={preparedPosts.length}
          currentPage={currentPage}
          totalPages={totalPages}
        />

        <FiltersPanel
          users={users}
          searchQuery={searchQuery}
          selectedUserId={selectedUserId}
          sortType={sortType}
          perPage={perPage}
          onSearchChange={handleSearchChange}
          onUserChange={handleUserChange}
          onSortChange={handleSortChange}
          onPerPageChange={handlePerPageChange}
          onResetFilters={handleResetFilters}
        />

        {isLoading && <StatusMessage type="loading" text="Loading posts..." />}
        {error && <StatusMessage type="error" text={error} />}

        {!isLoading && !error && (
          <>
            <PostList posts={currentPosts} users={users} />

            {preparedPosts.length === 0 ? (
              <StatusMessage
                type="empty"
                text="No posts found. Try changing the filters."
              />
            ) : (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                onNextPage={handleNextPage}
                onPreviousPage={handlePreviousPage}
              />
            )}
          </>
        )}
      </section>
    );
  }

