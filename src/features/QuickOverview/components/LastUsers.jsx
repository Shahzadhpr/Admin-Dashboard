import SectionTitle from "../../../components/common/SectionTitle"
import OpenInPage from "./OpenInPage"
import { useCallback } from "react"
import useApiResource from "../../../hooks/useApiResource"
import { usersApi } from "../../../services/api"
import { asList, toUser } from "../../../services/mappers"
import { ApiError, ApiLoading } from "../../../components/common/ApiState"
import UserCard from "./UserCard"

const LastUsers = () => {
  const loadUsers = useCallback(async () => asList(await usersApi.list()).map(toUser), [])
  const { data: allUsers, loading, error, reload } = useApiResource(loadUsers)
  return (
    <div className="lg:col-span-2 max-h-max">
        <SectionTitle Title="آخرین کاربران" className="text-sm sm:text-base md:text-lg lg:text-xl"/>

        <div>
            {loading ? <ApiLoading rows={3} /> : error ? (
              <ApiError message={error} onRetry={reload} />
            ) : (
              [...allUsers].reverse().slice(0, 5).map(user => {
                 return <UserCard key={user.id} {...user}/>
              })
            )}
        </div>

        <OpenInPage itemLength={allUsers.length} navigateTo="/Users"/>
    </div>
  )
}

export default LastUsers