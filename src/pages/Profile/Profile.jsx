import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Alert, Button, Card, Dropdown, DropdownItem, Spinner } from "flowbite-react";
import { HiInformationCircle } from "react-icons/hi";
import { AuthContext } from "../../Context/AuthContext";
import { getUserProfile } from "../../api/services";
import { getErrorMessage } from "../../api/client";
import PostItem from "../../components/PostItem/PostItem";
import CreatePost from "../../components/PostItem/CreatePost";
import ChangePasswordModal from "./ChangePasswordModal";
import UploadPhotoModal from "./UploadPhotoModal";

export default function Profile() {
  const { id } = useParams();
  const { userData } = useContext(AuthContext);
  const profileId = id || userData?._id;
  const isMe = profileId === userData?._id;

  const [openPassword, setOpenPassword] = useState(false);
  const [openPhoto, setOpenPhoto] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["profile", profileId],
    queryFn: () => getUserProfile(profileId),
    enabled: !!profileId,
  });

  if (isLoading || !profileId) {
    return (
      <div className="flex justify-center mt-8">
        <Spinner size="xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert color="failure" icon={HiInformationCircle} className="mt-3 max-w-md mx-auto">
        {getErrorMessage(error)}
      </Alert>
    );
  }

  const user = data?.data?.user || data?.user;
  const posts = data?.data?.posts || data?.posts || [];
  const shownUser = user || (isMe ? userData : null);

  return (
    <>
      <Card className="max-w-2xl mx-auto mt-5">
        {isMe && (
          <div className="flex justify-end px-4 pt-4">
            <Dropdown inline label="">
              <DropdownItem onClick={() => setOpenPhoto(true)}>Upload Photo</DropdownItem>
            </Dropdown>
          </div>
        )}

        <div className="flex flex-col items-center pb-10">
          <img
            alt="User profile"
            height="96"
            width="96"
            src={shownUser?.photo}
            className="mb-3 h-24 w-24 rounded-full shadow-lg object-cover bg-gray-200"
            onError={(e) => (e.currentTarget.src = "/vite.svg")}
          />
          <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
            {shownUser?.name}
          </h5>
          <span className="text-sm text-gray-500 dark:text-gray-400">{shownUser?.email}</span>

          {isMe && (
            <div className="mt-4 flex space-x-3 lg:mt-6">
              <Button onClick={() => setOpenPassword(true)}>Change Password</Button>
            </div>
          )}
        </div>
      </Card>

      {isMe && <CreatePost />}

      {posts.length === 0 && <p className="text-center text-gray-500 mt-8">No posts yet.</p>}
      {posts.map((post) => (
        <PostItem post={post} key={post._id} />
      ))}

      {openPassword && (
        <ChangePasswordModal openModal={openPassword} setOpenModal={setOpenPassword} />
      )}
      {openPhoto && <UploadPhotoModal openModal={openPhoto} setOpenModal={setOpenPhoto} />}
    </>
  );
}
