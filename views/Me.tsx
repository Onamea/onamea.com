import { type FunctionComponent } from "preact"
import { fetchingMyIdentityError, myIdentity } from "../lib/myIdentity.ts"
import ErrorDisplay from "../components/ErrorDisplay.tsx"
import IdentityDisplay from "../components/IdentityDisplay.tsx"
import IdentityUpdateForm from "../components/IdentityUpdateForm.tsx"
import LogoutButton from "../components/LogoutButton.tsx"
import PageLayout from "../components/PageLayout.tsx"

const Me: FunctionComponent = () => {
  return (
    <PageLayout>
      <div class="py-4">
        {myIdentity.value === undefined ? (
          <p>
            You are not identified. Please <a href="/identify">identify</a> first.
          </p>
        ) : (
          <>
            <LogoutButton />
            <ErrorDisplay message={fetchingMyIdentityError.value} />
            <IdentityDisplay identity={myIdentity.value} />
            <IdentityUpdateForm identity={myIdentity.value} />
          </>
        )}
      </div>
    </PageLayout>
  )
}

export default Me
