"use client";

import { Button } from "@/components/ui/button";
import { url } from "@/lib/metadata";

export function CryptoBot() {
  const tweetText = `Check out this crypto project! ${url}`;

  const handleTweet = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      tweetText
    )}`;
    window.open(twitterUrl, "_blank");
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <Button onClick={handleTweet}>Tweet Crypto Project</Button>
    </div>
  );
}
