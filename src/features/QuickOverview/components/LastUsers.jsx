import SectionTitle from "../../../components/common/SectionTitle"
import OpenInPage from "./OpenInPage"
import useUsers from "../../../hooks/useUsers"
import { ApiLoading } from "../../../components/common/ApiState"
import UserCard from "./UserCard"

const LastUsers = () => {
  const { data: allUsers, loading } = useUsers()
  return (
    <div className="lg:col-span-2 max-h-max">
        <SectionTitle Title="آخرین کاربران" className="text-sm sm:text-base md:text-lg lg:text-xl"/>

        <div>
            {loading ? <ApiLoading rows={3} /> : (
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