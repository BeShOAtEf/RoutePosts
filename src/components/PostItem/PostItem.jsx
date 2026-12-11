import { useContext, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionPanel,
  AccordionTitle,
  Button,
  Card,
  Dropdown,
  DropdownItem,
} from "flowbite-react";
import { Link, useLocation } from "react-router-dom";
import { FaComment } from "react-icons/fa";
import { formatDate } from "../lib/FormatDate";
import Comments from "../Comments/Comments";
import CreateComment from "../Comments/CreateComment";
import { AuthContext } from "../../Context/AuthContext";
import UpdatePostModal from "./UpdatePostModal";
import DeletePostModal from "./DeletePostModal";
import LikeButton from "./LikeButton";

export default function PostItem({ post, onDeleted }) {
  const loc = useLocation();
  const locationPath = loc.pathname.startsWith("/post");
  const { body, image, createdAt, user, _id, commentsCount, topComment } = post;

  const { userData } = useContext(AuthContext);
  const [openUpdate, setOpenUpdate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const isOwner = !!userData?._id && userData._id === user?._id;

  return (
    <Card className="max-w-2xl mx-auto my-5">
      <div className="flex gap-3 items-center justify-between">
        <Link to={`/profile/${user?._id}`} className="flex gap-3 items-center">
          <img
            src={user?.photo}
            alt={user?.name}
            className="rounded-full w-12 h-12 object-cover bg-gray-200"
            onError={(e) => (e.currentTarget.src = "/vite.svg")}
          />
          <div>
            <span className="font-semibold">{user?.name}</span>
            <p className="text-xs text-gray-500">{formatDate(createdAt)}</p>
          </div>
        </Link>

        {isOwner && (
          <Dropdown inline label="">
            <DropdownItem onClick={() => setOpenUpdate(true)}>Edit</DropdownItem>
            <DropdownItem onClick={() => setOpenDelete(true)}>Delete</DropdownItem>
          </Dropdown>
        )}
      </div>

      {image && <img src={image} alt="post" className="rounded-lg max-h-96 object-cover" />}

      <p className="font-normal text-gray-900 dark:text-gray-400 break-words">{body}</p>

      <div className="flex items-center gap-5 text-gray-600 dark:text-gray-300">
        <LikeButton post={post} />
        <div className="flex items-center gap-2">
          <FaComment fontSize={"20"} />
          <span>{commentsCount || 0}</span>
        </div>
      </div>

      {!locationPath && (
        <Button as={Link} to={`/postdetails/${_id}`}>
          Show details
        </Button>
      )}

      <CreateComment post={_id} />

      {topComment && !locationPath && (
        <div className="flex gap-3 bg-gray-100 dark:bg-gray-700 my-2 rounded-lg p-3">
          <img
            src={topComment.commentCreator?.photo}
            alt={topComment.commentCreator?.name}
            className="h-10 w-10 rounded-full object-cover"
            onError={(e) => (e.currentTarget.src = "/vite.svg")}
          />
          <div>
            <span className="font-semibold text-sm">{topComment.commentCreator?.name}</span>
            <p className="text-xs text-gray-500">{formatDate(topComment.createdAt)}</p>
            <p className="font-medium mt-1">{topComment.content}</p>
          </div>
        </div>
      )}

      {locationPath && (
        <Accordion alwaysOpen={true}>
          <AccordionPanel>
            <AccordionTitle>Show all comments ({commentsCount || 0})</AccordionTitle>
            <AccordionContent>
              <Comments id={_id} />
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      )}

      {openUpdate && (
        <UpdatePostModal openModal={openUpdate} setOpenModal={setOpenUpdate} post={post} />
      )}
      {openDelete && (
        <DeletePostModal
          openModal={openDelete}
          setOpenModal={setOpenDelete}
          postId={_id}
          onDeleted={onDeleted}
        />
      )}
    </Card>
  );
}
