# Stage - 1

From node AS builder

WORKDIR /Node 

COPY package.json .

RUN npm install

COPY . .

CMD ["npm", "start"]

# stage - 2

FROM node:22-alpine 

WORKDIR /Node 

COPY --from=builder /Node/package.json .
COPY --from=builder /Node/app.js .
COPY --from=builder /Node/node_modules /node_modules


EXPOSE 3000

CMD ["npm", "start"]