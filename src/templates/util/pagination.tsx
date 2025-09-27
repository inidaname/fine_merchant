import React from "react";

import { Button, HStack } from "@components";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = (
  { currentPage, totalPages, onPageChange },
) => {
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    // eslint-disable-next-line prefer-const
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          onClick={() => handlePageChange(i)}
          variant={i === currentPage ? "solid" : "outline"}
          backgroundColor={i === currentPage ? "" : "unset"}
          className={`px-3 py-1 mx-1 rounded`}
        >
          {i}
        </Button>,
      );
    }
    return pages;
  };

  return (
    <HStack
      display={["none", "flex"]}
      justifyContent="flex-end"
      alignItems="center"
      className="flex mt-4 w-full"
    >
      <Button
        onClick={() => handlePageChange(currentPage - 1)}
        isDisabled={currentPage === 1}
        width="fit-content"
        variant="outline"
        backgroundColor="unset"
        className="px-3 py-1 mx-1 rounded"
      >
        Previous
      </Button>
      {renderPageNumbers()}
      <Button
        onClick={() => handlePageChange(currentPage + 1)}
        isDisabled={currentPage === totalPages}
        variant="outline"
        backgroundColor="unset"
        className="px-3 py-1 mx-1 rounded"
      >
        Next
      </Button>
    </HStack>
  );
};

export default Pagination;
