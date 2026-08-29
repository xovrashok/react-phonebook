import { createSelector } from "@reduxjs/toolkit";

export const selectContacts = (state) => state.contacts.items;
export const selectIsLoading = (state) => state.contacts.loading;
export const selectError = (state) => state.contacts.error;
export const selectNameFilter = (state) => state.filters.name;
export const selectCategoryFilter = (state) => state.filters.category;

export const selectFilteredContacts = createSelector(
  [selectContacts, selectNameFilter, selectCategoryFilter],
  (contacts, filter = "", categoryFilter = "all") => {
    return contacts.filter((contact) => {
      const name = contact.name || "";
      const matchesName = name.toLowerCase().includes(filter.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || contact.category === categoryFilter;

      return matchesName && matchesCategory;
    });
  },
);
