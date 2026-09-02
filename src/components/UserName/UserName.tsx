"use client";

import Link from "next/link";
import styles from "./UserName.module.css";

import React from 'react';
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { Tooltipped } from "../Tooltip";

type UserNameProps = {
  username: string;
  profileLink?: string;
  isDev?: boolean; // whether to use the gold glint (dev only)
} & React.HTMLAttributes<HTMLDivElement>;

/**
 * Common component for rendering an account's username.
 */
export const UserName = ({
  username,
  profileLink,
  isDev = false,
  className,
  ...rest
}: UserNameProps) => {

  const nameElement = profileLink?
    <Link href={profileLink} className="hover:underline">
      {username}
    </Link>
  :
    <>{username}</>
  ;

  return isDev? (

    <span className={twMerge(styles["username-gold-glint"], className)} {...rest}>
      <Tooltipped tooltip="ByteFight Developer">
        <Image width={128} height={128} src="/logo.png" alt="[DEV]" className={styles["username-gold-icon"]} />
      </Tooltipped>
      {nameElement}
    </span>

  ) : (

    <span className={twMerge("text-secondary-foreground w-fit", className)} {...rest}>
      {nameElement}
    </span>

  );
};
