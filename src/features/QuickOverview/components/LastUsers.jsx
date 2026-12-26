import SectionTitle from "../../../components/common/SectionTitle"
import OpenInPage from "./OpenInPage"
import users from "../../../data/users"
import useLocalStorage from "../../../hooks/useLocalStorage"
import UserCard from "./UserCard"

const LastUsers = () => {
  const [allUsers] = useLocalStorage("dashboard-users-v1", users)
  return (
    <div className="lg:col-span-2 max-h-max">
        <SectionTitle Title="آخرین کاربران" className="text-sm sm:text-base md:text-lg lg:text-xl"/>

        <div>
            {
                [...allUsers].reverse().slice(0, 5).map(user => {
                   return <UserCard key={user.id} {...user}/>
                })
            }
        </div>

        <OpenInPage itemLength={allUsers.length} navigateTo="/Users"/>
    </div>
  )
}

export default LastUsers