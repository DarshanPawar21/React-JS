import axios from "axios";

let memoryAccessToken = null;

export const Set_Access_token = (token) =>{
    memoryAccessToken = token;
};

export const Get_Access_token = () =>{
    return memoryAccessToken;
};


const Api = axios.create({
    baseURL:"http://localhost:5000/mrchat",
    withCredentials:true,
});


Api.interceptors.request.use(
    (config) =>{
        if(memoryAccessToken){
            config.headers['Authorization'] = `Bearer ${memoryAccessToken}`;
        }
        return config;
    },
    (error) =>Promise.reject(error)
);

Api.interceptors.response.use(
    (response)=>response, async (error) => {
        const originalRequest = error.config;
        if(
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry ||
            originalRequest.url?.includes("/refresh-token") ||
            originalRequest.url?.includes("/signin") ||
            originalRequest.url?.includes("/signup")
        ){
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try{
            const res = await Api.get('/refresh-token',{
                withCredentials:true
            });
            const newAccessToken = res.data.access_token;

            if(typeof newAccessToken !== "string" || !newAccessToken){
                throw new Error("Refresh response did not contain an access token");
            }

            Set_Access_token(newAccessToken);
            originalRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
            return Api(originalRequest);
        }catch(refresh_error){
            Set_Access_token(null);
            window.location.href = "/";
            return Promise.reject(refresh_error);
        }
    }
);

export default Api;