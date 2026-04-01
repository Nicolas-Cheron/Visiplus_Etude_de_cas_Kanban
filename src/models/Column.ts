import { Schema, model, Document } from 'mongoose';

/**
 * Column document interface.
 */
export interface IColumn extends Document {
  name: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  userId: Schema.Types.ObjectId;
}

/**
 * Column schema definition.
 * 
 * Represents a column in the Kanban board (e.g., "To Do", "In Progress", "Done").
 * Each column has a position to maintain order.
 */
const ColumnSchema = new Schema<IColumn>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    position: {
      type: Number,
      required: true,
      default: 0,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

ColumnSchema.index({ userId: 1, name: 1 }, { unique: true });

export const Column = model<IColumn>('Column', ColumnSchema);




