import strict from "assert/strict";
import {
  useHooks,
  logEvent,
  parseEvent,
  handleUnexpectedError,
} from "lambda-hooks";

const withHooks = useHooks({
  before: [logEvent, parseEvent],
  after: [],
  onError: [handleUnexpectedError],
});

const validationEventPath = async (state) => {
  const { pathSchema } = state.config;
  if (!pathSchema) throw Error("没传bodySchema");

  try {
    const { event } = state;
    await pathSchema.parse(event.pathParameters || {});
    return state;
  } catch (error) {
    state.exit = true;
    state.response = {
      statusCode: 400,
      body: JSON.stringify({
        message: error.message,
      }),
    };
  }
  return state;
};

const hooksWithValidation = ({ pathSchema }) => {
  return useHooks(
    {
        // logEvent, parseEvent,
      before: [ validationEventPath],
      after: [],
      onError: [handleUnexpectedError],
    },
    {
      pathSchema,
    }
  );
};

export { withHooks, hooksWithValidation };
