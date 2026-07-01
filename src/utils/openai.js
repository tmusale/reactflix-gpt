import OpenAI from "openai";
import { OPENAI_API_KEY } from "./constants";

const createOpenAIClient = (apiKey) =>
  new OpenAI({
    apiKey: apiKey || OPENAI_API_KEY,
    dangerouslyAllowBrowser: true,
  });

export default createOpenAIClient;
