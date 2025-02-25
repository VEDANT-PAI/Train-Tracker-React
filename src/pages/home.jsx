import React from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Typography,
  Button,
  IconButton,
} from "@material-tailwind/react";
import { CodeBracketIcon, VideoCameraIcon } from "@heroicons/react/24/solid";

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="relative flex h-screen content-center items-center justify-center pt-16 pb-32">
        <div className="absolute top-0 h-full w-full bg-[url('/img/train.jpg')] bg-cover bg-center opacity-25" />
        <div className="absolute top-0 h-full w-full bg-gradient-to-b from-blue-900/80 to-gray-900/80" />
        <div className="container relative mx-auto">
          <div className="flex flex-wrap items-center">
            <div className="mx-auto w-full px-4 text-center lg:w-8/12">
              <Typography variant="h1" color="white" className="mb-6 font-bold">
                Train Tracker
              </Typography>
              <Typography variant="lead" color="white" className="opacity-80">
                An advanced train tracking application powered by YOLOv8 AI model.
                Real-time object detection and tracking for railway monitoring.
              </Typography>
            </div>
          </div>
        </div>
      </div>

      <section className="-mt-32 px-4 pb-20 pt-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card className="border-none bg-gradient-to-br from-blue-900 to-gray-900 text-white">
              <CardHeader
                shadow={false}
                floated={false}
                className="mt-6 mb-0 rounded-none border-b border-white/10 bg-transparent px-6 pt-0 pb-4"
              >
                <div className="grid place-items-center">
                  <IconButton className="rounded-full bg-blue-500/20 p-6 text-blue-300">
                    <VideoCameraIcon className="h-10 w-10" />
                  </IconButton>
                </div>
              </CardHeader>
              <CardBody>
                <Typography
                  variant="h5"
                  className="mb-4 text-center text-blue-300"
                >
                  Video Processing
                </Typography>
                <Typography className="text-center text-gray-300">
                  Process video feeds in real-time using OpenCV for train detection
                  and tracking.
                </Typography>
              </CardBody>
            </Card>

            <Card className="border-none bg-gradient-to-br from-blue-900 to-gray-900 text-white">
              <CardHeader
                shadow={false}
                floated={false}
                className="mt-6 mb-0 rounded-none border-b border-white/10 bg-transparent px-6 pt-0 pb-4"
              >
                <div className="grid place-items-center">
                  <IconButton className="rounded-full bg-blue-500/20 p-6 text-blue-300">
                    <CodeBracketIcon className="h-10 w-10" />
                  </IconButton>
                </div>
              </CardHeader>
              <CardBody>
                <Typography
                  variant="h5"
                  className="mb-4 text-center text-blue-300"
                >
                  YOLOv8 Integration
                </Typography>
                <Typography className="text-center text-gray-300">
                  Utilizing the state-of-the-art YOLOv8 model for accurate object
                  detection and tracking.
                </Typography>
              </CardBody>
            </Card>
          </div>

          <div className="mt-32 flex flex-wrap items-center">
            <div className="mx-auto -mt-8 w-full px-4 text-center md:w-5/12">
              <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-400 p-3 text-center shadow-lg">
                <VideoCameraIcon className="h-8 w-8 text-white" />
              </div>
              <Typography variant="h3" className="mb-3 font-bold text-white">
                How It Works
              </Typography>
              <Typography className="mb-8 text-gray-400">
                The Train Tracker application uses computer vision and deep learning
                to detect and track trains in video feeds. Built with Python,
                OpenCV, and the YOLOv8 model, it provides real-time monitoring
                capabilities through an intuitive interface.
              </Typography>
              <Button 
                variant="gradient"
                color="blue"
                className="from-blue-600 to-blue-400"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
