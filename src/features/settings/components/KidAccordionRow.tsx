import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/ui/display/avatar"
import { Badge } from "@/common/ui/display/badge"
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/common/ui/surfaces/accordion"
import { firstInitial } from "@/common/utils/firstInitial"
import { UserProfile } from "@/features/user/types"
import {
  CoinsIcon,
  PiggyBankIcon,
} from "lucide-react"

interface KidAccordionRowProps {
  profile: UserProfile
  username: string
}

export const KidAccordionRow = ({ profile, username }: KidAccordionRowProps) => {
  return (
    <AccordionItem value={profile.userId}>
      <AccordionTrigger className="w-full items-center py-3 hover:bg-muted/50 hover:no-underline hover:cursor-pointer">
        <div className="flex flex-1 items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage src={profile.avatarUrl} alt={profile.firstName} />
              <AvatarFallback>
                {firstInitial(profile.firstName)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start gap-0.5">
              <span className="font-medium leading-none">
                {profile.firstName}
              </span>
              <span className="text-muted-foreground text-xs">
                {username}
              </span>
            </div>
            {profile.statusEmoji && (
              <span className="text-sm">{profile.statusEmoji}</span>
            )}
          {profile.status && (
            <p className="text-muted-foreground text-sm">{profile.status}</p>
          )}
        </div>
      </AccordionTrigger>
      <AccordionContent>
        <div className="flex flex-col gap-3 pl-12">

          {profile.bio && (
            <p className="text-sm">{profile.bio}</p>
          )}
          <div className="flex flex-wrap gap-3">
            <Badge variant="default" className="gap-1.5">
              <CoinsIcon className="h-3 w-3" />
              {profile.pointTotal} pts
            </Badge>
            <Badge variant="default" className="gap-1.5">
              <PiggyBankIcon className="h-3 w-3" />
              {profile.piggyBankDisplay}
            </Badge>
          </div>
          {profile.birthDate && (
            <p className="text-muted-foreground text-xs">
              Birthday: {new Date(profile.birthDate).toLocaleDateString()}
            </p>
          )}
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}
