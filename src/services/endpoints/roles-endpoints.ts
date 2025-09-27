import { apiSlice } from "@services/apiSlice";

export const rolesEndponts = apiSlice.injectEndpoints({
  endpoints: (builders) => ({
    getAllRoles: builders.query<RolesData, void>({
      query: () => ({
        url: "/roles",
        method: "GET",
      }),
      providesTags: ["roles"],
    }),
    createRole: builders.mutation({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: ["roles"],
    }),
    assignPermission: builders.mutation({
      query: (body) => ({
        url: "/roles/assignpermission",
        method: "POST",
        body,
      }),
      invalidatesTags: ["roles"],
    }),
    assignRole: builders.mutation({
      query: (body) => ({
        url: "/roles/assignrole",
        method: "POST",
        body,
      }),
      invalidatesTags: ["roles"],
    }),
    createPermission: builders.mutation({
      query: (body) => ({
        url: "/roles/permission",
        method: "POST",
        body,
      }),
      invalidatesTags: ["roles"],
    }),
    getPermissions: builders.query({
      query: () => ({
        url: "/roles/permission",
        method: "GET",
      }),
      providesTags: ["roles"],
    }),
  }),
});

export const {
  useAssignPermissionMutation,
  useAssignRoleMutation,
  useCreatePermissionMutation,
  useCreateRoleMutation,
  useGetAllRolesQuery,
  useGetPermissionsQuery,
  useLazyGetAllRolesQuery,
  useLazyGetPermissionsQuery,
} = rolesEndponts;
