FROM node:20-alpine AS deps
ARG NEXT_PUBLIC_API_URL
WORKDIR /app
COPY web/package*.json ./
RUN npm install
COPY web .
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
RUN npm run build

FROM node:20-alpine AS runner
ARG NEXT_PUBLIC_API_URL
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
COPY --from=deps /app .
EXPOSE 3000
CMD ["npm", "run", "start"]
