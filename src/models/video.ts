import { Document, model, models, Schema } from "mongoose";

const VIDEO_DIMENSIONS = {
  width: 1080,
  height: 1920,
} as const;

type VideoTransaformationType = {
  height: number;
  width: number;
  quiality: number;
};

type VideoModelType = Document & {
  title: string;
  description: string;
  thumnailUrl: string;
  controls: boolean;
  transformation: Partial<VideoTransaformationType>;
  createdAt: Date;
  updatedAt: Date;
};

const VideoSchema = new Schema<VideoModelType>(
  {
    title: { type: String, required: true },
    description: { type: String },
    thumnailUrl: { type: String, required: true },
    controls: { type: Boolean, default: true },
    transformation: {
      height: { type: Number, default: VIDEO_DIMENSIONS.height },
      width: { type: Number, default: VIDEO_DIMENSIONS.width },
    },
  },
  { timestamps: true }
);

const Video = models?.Video || model<VideoModelType>("Video", VideoSchema);

export { Video, VIDEO_DIMENSIONS };
export type { VideoModelType, VideoTransaformationType };
