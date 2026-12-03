FROM node:22-alpine
# image node sudah punya user "node" dengan uid 1000 (syarat HF Spaces)
RUN npm install -g serve@14
USER node
WORKDIR /home/node/app
COPY --chown=node:node dist ./dist
EXPOSE 7860
CMD ["serve", "dist", "--listen", "7860", "--no-clipboard"]
