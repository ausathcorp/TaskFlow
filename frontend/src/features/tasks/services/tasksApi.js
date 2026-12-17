import api from '@/app/api'

const tasksApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTaskStatistics: builder.query({
      query: () => '/tasks/statistics',
      providesTags: ['TasksStats'],
    }),
    createTask: builder.mutation({
      query: (body) => ({
        url: '/tasks/',
        method: 'POST',
        body
      }),
    })
  })
});

export const { 
  useGetTaskStatisticsQuery,
  useCreateTaskMutation,
} = tasksApi;
export default tasksApi;