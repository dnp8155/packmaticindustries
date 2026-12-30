const isNode = typeof window === 'undefined';

const getAppParams = () => ({
  appId: 'packmatic-industries',
  token: isNode ? null : window.localStorage.getItem('packmatic_store_v1_session'),
  functionsVersion: null,
  appBaseUrl: isNode ? '' : window.location.origin,
});

export const appParams = {
  ...getAppParams(),
};
