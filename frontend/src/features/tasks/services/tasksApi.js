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
    }),
    updateTask: builder.mutation({
      query: ({taskId, data}) => ({
        url: `/tasks/${taskId}`,
        method: 'PATCH',
        body: data
      }),
    }),
    updateTaskStatus: builder.mutation({
      query: ({taskId, status}) => ({
        url: `/tasks/${taskId}/status`,
        method: 'PATCH',
        body: { status }
      })
    })
  })
});

export const { 
  useGetTaskStatisticsQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
} = tasksApi;
export default tasksApi;