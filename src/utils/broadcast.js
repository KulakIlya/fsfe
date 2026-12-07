export const broadcast = (clients, data) => {
  clients.forEach((client) => {
    client.send(data);
  });
};
