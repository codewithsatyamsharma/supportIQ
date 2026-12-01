export const ENDPOINTS = {
    AUTH:{
        REGISTER:"/auth/register",
        LOGIN:"/auth/login",
        LOGOUT:"/auth/logout",
        ME:'/auth/me'
    },



    CONVERSATIONS:{
        BASE:"/conversations",
        MESSAGES:(id:string) => `/conversations/${id}/messages`,
        DETAILS:(id:string) => `/conversations/${id}`
    },

    TICKETS:{
        BASE:'/tickets',
        DETAILS:(id : string) => `/tickets/${id}`
    },
     ORDERS: {
    BASE: "/orders",
  },
}