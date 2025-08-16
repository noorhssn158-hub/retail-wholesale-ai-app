import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({locale}) => {
  // Validate that the incoming `locale` parameter is valid
  if (!['en', 'so'].includes(locale)) {
    // Handle invalid locale, e.g., by redirecting or showing an error
  }

  return {
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
