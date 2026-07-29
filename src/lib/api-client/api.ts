import {
  useMutation,
  useQuery
} from '@tanstack/react-query';
import type {
  MutationFunction,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult
} from '@tanstack/react-query';

import type {
  AdminLoginRequest,
  AdminLoginResponse,
  CreateLeadRequest,
  ErrorResponse,
  HealthStatus,
  LeadResponse
} from './api.schemas';

import { customFetch } from './custom-fetch';
import type { ErrorType, BodyType } from './custom-fetch';

type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];

// ─── Health Check ─────────────────────────────────────────────────────────────

export const getHealthCheckUrl = () => `/api/healthz`;

export const healthCheck = async (options?: RequestInit): Promise<HealthStatus> =>
  customFetch<HealthStatus>(getHealthCheckUrl(), { ...options, method: 'GET' });

export const getHealthCheckQueryKey = () => [`/api/healthz`] as const;

export const getHealthCheckQueryOptions = <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(
  options?: { query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>; request?: SecondParameter<typeof customFetch> }
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};
  const queryKey = queryOptions?.queryKey ?? getHealthCheckQueryKey();
  const queryFn: QueryFunction<Awaited<ReturnType<typeof healthCheck>>> = ({ signal }) =>
    healthCheck({ signal, ...requestOptions });
  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & { queryKey: QueryKey };
};

export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;

export function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(
  options?: { query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>; request?: SecondParameter<typeof customFetch> }
): UseQueryResult<TData, TError> & { queryKey: QueryKey } {
  const queryOptions = getHealthCheckQueryOptions(options);
  const query = useQuery(queryOptions) as UseQueryResult<TData, TError> & { queryKey: QueryKey };
  return { ...query, queryKey: queryOptions.queryKey };
}

// ─── Admin Login ──────────────────────────────────────────────────────────────

export const getAdminLoginUrl = () => `/api/admin/login`;

export const adminLogin = async (adminLoginRequest: AdminLoginRequest, options?: RequestInit): Promise<AdminLoginResponse> =>
  customFetch<AdminLoginResponse>(getAdminLoginUrl(), {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(adminLoginRequest),
  });

export const getAdminLoginMutationOptions = <TError = ErrorType<ErrorResponse>, TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, { data: BodyType<AdminLoginRequest> }, TContext>; request?: SecondParameter<typeof customFetch> }
): UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, { data: BodyType<AdminLoginRequest> }, TContext> => {
  const mutationKey = ['adminLogin'];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof adminLogin>>, { data: BodyType<AdminLoginRequest> }> = (props) => {
    const { data } = props ?? {};
    return adminLogin(data, requestOptions);
  };
  return { mutationFn, ...mutationOptions };
};

export type AdminLoginMutationResult = NonNullable<Awaited<ReturnType<typeof adminLogin>>>;
export type AdminLoginMutationBody = BodyType<AdminLoginRequest>;
export type AdminLoginMutationError = ErrorType<ErrorResponse>;

export const useAdminLogin = <TError = ErrorType<ErrorResponse>, TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Awaited<ReturnType<typeof adminLogin>>, TError, { data: BodyType<AdminLoginRequest> }, TContext>; request?: SecondParameter<typeof customFetch> }
): UseMutationResult<Awaited<ReturnType<typeof adminLogin>>, TError, { data: BodyType<AdminLoginRequest> }, TContext> =>
  useMutation(getAdminLoginMutationOptions(options));

// ─── Leads ────────────────────────────────────────────────────────────────────

export const getGetLeadsUrl = () => `/api/leads`;

export const getLeads = async (options?: RequestInit): Promise<LeadResponse[]> =>
  customFetch<LeadResponse[]>(getGetLeadsUrl(), { ...options, method: 'GET' });

export const getGetLeadsQueryKey = () => [`/api/leads`] as const;

export const getGetLeadsQueryOptions = <TData = Awaited<ReturnType<typeof getLeads>>, TError = ErrorType<ErrorResponse>>(
  options?: { query?: UseQueryOptions<Awaited<ReturnType<typeof getLeads>>, TError, TData>; request?: SecondParameter<typeof customFetch> }
) => {
  const { query: queryOptions, request: requestOptions } = options ?? {};
  const queryKey = queryOptions?.queryKey ?? getGetLeadsQueryKey();
  const queryFn: QueryFunction<Awaited<ReturnType<typeof getLeads>>> = ({ signal }) =>
    getLeads({ signal, ...requestOptions });
  return { queryKey, queryFn, ...queryOptions } as UseQueryOptions<Awaited<ReturnType<typeof getLeads>>, TError, TData> & { queryKey: QueryKey };
};

export type GetLeadsQueryResult = NonNullable<Awaited<ReturnType<typeof getLeads>>>;
export type GetLeadsQueryError = ErrorType<ErrorResponse>;

export function useGetLeads<TData = Awaited<ReturnType<typeof getLeads>>, TError = ErrorType<ErrorResponse>>(
  options?: { query?: UseQueryOptions<Awaited<ReturnType<typeof getLeads>>, TError, TData>; request?: SecondParameter<typeof customFetch> }
): UseQueryResult<TData, TError> & { queryKey: QueryKey } {
  const queryOptions = getGetLeadsQueryOptions(options);
  const query = useQuery(queryOptions) as UseQueryResult<TData, TError> & { queryKey: QueryKey };
  return { ...query, queryKey: queryOptions.queryKey };
}

export const getCreateLeadUrl = () => `/api/leads`;

export const createLead = async (createLeadRequest: CreateLeadRequest, options?: RequestInit): Promise<LeadResponse> =>
  customFetch<LeadResponse>(getCreateLeadUrl(), {
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(createLeadRequest),
  });

export const getCreateLeadMutationOptions = <TError = ErrorType<ErrorResponse>, TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Awaited<ReturnType<typeof createLead>>, TError, { data: BodyType<CreateLeadRequest> }, TContext>; request?: SecondParameter<typeof customFetch> }
): UseMutationOptions<Awaited<ReturnType<typeof createLead>>, TError, { data: BodyType<CreateLeadRequest> }, TContext> => {
  const mutationKey = ['createLead'];
  const { mutation: mutationOptions, request: requestOptions } = options
    ? options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey
      ? options
      : { ...options, mutation: { ...options.mutation, mutationKey } }
    : { mutation: { mutationKey }, request: undefined };

  const mutationFn: MutationFunction<Awaited<ReturnType<typeof createLead>>, { data: BodyType<CreateLeadRequest> }> = (props) => {
    const { data } = props ?? {};
    return createLead(data, requestOptions);
  };
  return { mutationFn, ...mutationOptions };
};

export type CreateLeadMutationResult = NonNullable<Awaited<ReturnType<typeof createLead>>>;
export type CreateLeadMutationBody = BodyType<CreateLeadRequest>;
export type CreateLeadMutationError = ErrorType<ErrorResponse>;

export const useCreateLead = <TError = ErrorType<ErrorResponse>, TContext = unknown>(
  options?: { mutation?: UseMutationOptions<Awaited<ReturnType<typeof createLead>>, TError, { data: BodyType<CreateLeadRequest> }, TContext>; request?: SecondParameter<typeof customFetch> }
): UseMutationResult<Awaited<ReturnType<typeof createLead>>, TError, { data: BodyType<CreateLeadRequest> }, TContext> =>
  useMutation(getCreateLeadMutationOptions(options));
