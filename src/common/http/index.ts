import axios, { type AxiosInstance } from 'axios'

import __ENV__ from '~/constants/env.const.ts'

class AxiosApi {
  instance: AxiosInstance
  private accessToken: string

  constructor() {
    this.accessToken = ''

    this.instance = axios.create({
      baseURL: __ENV__.URL.API,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    this.instance.interceptors.request.use(
      (config) => {
        if (this.accessToken && config.headers) {
          config.headers.authorization = this.accessToken
        }
        return config
      },
      (error) => {
        return Promise.reject(error)
      },
    )
  }
}

const axiosApi = new AxiosApi().instance
export default axiosApi
