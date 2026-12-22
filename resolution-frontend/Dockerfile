FROM dhi.io/bun:1-dev AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build && rm -rf node_modules && bun install --frozen-lockfile --production --ignore-scripts

FROM dhi.io/bun:1
WORKDIR /app
COPY --from=build --chown=65532:65532 /app/build build/
COPY --from=build --chown=65532:65532 /app/node_modules node_modules/
COPY --from=build --chown=65532:65532 /app/drizzle drizzle/
COPY --from=build --chown=65532:65532 /app/package.json /app/start.ts ./
ENV NODE_ENV=production
ENV PORT=3000
ENV BODY_SIZE_LIMIT=10M
USER 65532
EXPOSE 3000
CMD ["bun", "start.ts"]
