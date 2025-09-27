if [ "$CF_PAGES_BRANCH" == "production" ]; then
  TARGET_ENV="production" npx @cloudflare/next-on-pages@1

elif [ "$CF_PAGES_BRANCH" == "staging" ]; then
  TARGET_ENV="staging" npx @cloudflare/next-on-pages@1

else
  TARGET_ENV="development" npx @cloudflare/next-on-pages@1
fi