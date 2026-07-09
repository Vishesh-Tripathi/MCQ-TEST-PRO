import { Schema, model, type Document, type Types } from "mongoose";

export interface IQuestion extends Document {
  _id: Types.ObjectId;
  groupId: Types.ObjectId;
  topic: string;
  difficultyLevel: string;
  questionText: string;
  choices: [string, string, string, string];
  correctAnswer: 1 | 2 | 3 | 4;
  explanation?: string;
}

const questionSchema = new Schema<IQuestion>({
  groupId: { type: Schema.Types.ObjectId, ref: "QuestionGroup", required: true, index: true },
  topic: { type: String, default: "" },
  difficultyLevel: { type: String, default: "Medium" },
  questionText: { type: String, required: true },
  choices: {
    type: [String],
    required: true,
    validate: {
      validator: (v: string[]) => v.length === 4 && v.every((c) => c.trim().length > 0),
      message: "A question must have exactly 4 non-empty choices",
    },
  },
  correctAnswer: { type: Number, required: true, min: 1, max: 4 },
  explanation: { type: String, default: "" },
});

export const Question = model<IQuestion>("Question", questionSchema);
