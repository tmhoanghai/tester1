import appPromise from "../dist/server.cjs";

export default async (req, res) => {
  const app = await appPromise;
  return app(req, res);
};
