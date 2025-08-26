let ORIGIN = "";
let PORT = 0;

export const setOriginConfig = (origin: string, port: number) => {
    ORIGIN = origin;
    PORT = port;
};

export const getOrigin = () => ORIGIN;
export const getPort = () => PORT;
