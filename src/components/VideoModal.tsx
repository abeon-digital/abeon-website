"use client";

import { Dialog, Transition } from "@headlessui/react";
import Script from "next/script";
import { Fragment } from "react";
import { useToggle } from "react-use";
import { PlayButton } from "./PlayButton";
import { Button } from "./common/Button";

type VideoModalProps = {
  videoId: string;
};

export function VimeoVideoModal({ videoId }: VideoModalProps) {
  const [on, toggle] = useToggle(false);

  return (
    <>
      <PlayButton
        label="Conheça a Abeon"
        content="Aperte o Play!"
        onClick={() => toggle(true)}
      />

      <Transition appear show={on} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-10"
          onClose={() => toggle(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/80" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-4xl py-8 transform overflow-hidden rounded-2xl bg-black p-6 text-left align-middle shadow-xl transition-all">
                  <div>
                    <div
                      style={{ padding: "56.25% 0 0 0", position: "relative" }}
                    >
                      <iframe
                        src={`https://player.vimeo.com/video/${videoId}?h=d9f6a17733&amp;badge=0&amp;autopause=0&amp;quality_selector=1&amp;player_id=0&amp;app_id=58479`}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                        }}
                        title="Vídeo Abeon"
                      ></iframe>
                    </div>
                    <Script src="https://player.vimeo.com/api/player.js" />
                  </div>

                  <div className="mt-4">
                    <Button color="inverted" onClick={() => toggle(false)}>
                      Fechar
                    </Button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
