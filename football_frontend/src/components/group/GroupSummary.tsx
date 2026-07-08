import { Link } from "react-router";
import type { Group } from "../../pages/group/MyGroups";

interface GroupSummaryProps {
    group: Group
}

function GroupSummary({ group }: GroupSummaryProps) {
    return (
        <div className="flex items-center">
            <Link to={`/groups/${group.id}`} className="flex flex-2">
                <div
                    className="group hover:bg-secondary bg-surface border border-border shadow-custom p-6 m-4 rounded-2xl 
                        flex justify-between transition-all duration-200 ease-out hover:-translate-y-1 cursor-pointer w-[400px]"

                >
                    <div className="group-hover:text-black">
                        <div className="font-extrabold text-gray-300 text-2xl group-hover:text-black mr-2">
                            {group.name}
                        </div>
                        <div className="font-medium text-gray-300 text-sm mt-2 group-hover:text-black">
                            Owner: {group.owner.name}
                        </div>
                    </div>
                    <div className="group-hover:text-black">
                        <div className=" group-hover:text-black m-2 mr-4">Your Position: 12</div>
                        <div className=" group-hover:text-black m-2 mr-4">Leader:  </div>
                        <div className="group-hover:text-black m-2 mr-4">National Rank: </div>
                        <div className="group-hover:text-black m-2 mr-4">Global Rank: </div>
                    </div>
                </div>
            </Link>
            <Link to={'/group/id/edit'} className=" bg-secondary text-black py-2 px-4 rounded-2xl 
                    font-semibold cursor-pointer hover:bg-background_hov hover:scale-105 
                    transition-transform duration-150 ease-in-out ">
                Edit Group
            </Link>
        </div>

    );
}
export default GroupSummary;