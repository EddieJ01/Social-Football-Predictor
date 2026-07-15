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
                    className="group hover:bg-surface/30 bg-surface border border-border shadow-custom p-6 m-4 rounded-2xl 
                        flex justify-between transition-all duration-200 ease-out hover:-translate-y-1 cursor-pointer w-[400px]"
                >
                    <div className="flex flex-col justify-evenly 
                    group-hover:text-black 
                    w-[50%]">
                        <div className="font-extrabold text-gray-300 text-md  mr-2">
                            {group.name}
                        </div>
                        <div className="font-medium text-gray-300 text-xs mt-2 ">
                            Owner: {group.owner.name}
                        </div>
                        <Link to={`/group/${group.id}/edit`} className=" 
                        bg-secondary 
                        text-black 
                        py-2 px-4 
                        mt-3
                        rounded-2xl 
                        font-semibold 
                        cursor-pointer 
                        hover:bg-background_hov hover:scale-105 transition-transform duration-150 ease-in-out ">
                            Edit Group
                        </Link>
                    </div>
                    <div >
                        <div className="my-2">Your Position: 12</div>
                        <div className="my-2">Leader:  </div>
                        <div className="my-2">National Rank: </div>
                        <div className="my-2">Global Rank: </div>
                    </div>

                </div>

            </Link>

        </div>

    );
}
export default GroupSummary;