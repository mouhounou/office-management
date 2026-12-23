import { AxiosError, AxiosHeaders, type AxiosAdapter, type AxiosResponse } from "axios";

import { createDemoApi } from "../../../demo/api";

const handle = createDemoApi();

/** Remplace le réseau par la fausse API de demo/ (chargé uniquement en `--mode demo`). */
export const demoAdapter: AxiosAdapter = async (config) => {
  // Court délai : laisse voir les états de chargement.
  await new Promise((resolve) => setTimeout(resolve, 150));

  const url = `${config.baseURL ?? ""}${config.url ?? ""}`;
  const authorization = String(AxiosHeaders.from(config.headers).get("Authorization") ?? "");
  const { status, data } = handle({
    method: (config.method ?? "get").toUpperCase(),
    path: url.replace(/^.*?\/api(?=\/)/, ""),
    params: config.params ?? {},
    body: typeof config.data === "string" ? JSON.parse(config.data) : (config.data ?? {}),
    token: authorization.replace(/^Bearer /, "") || null,
  });

  const response: AxiosResponse = { status, data, statusText: "", headers: {}, config };
  if (status >= 400) {
    throw new AxiosError("Erreur de la démo", AxiosError.ERR_BAD_REQUEST, config, null, response);
  }
  return response;
};
