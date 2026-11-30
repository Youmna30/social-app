import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { ICloudProvider } from "./cloud.interface";

interface IS3Config {
  region: string;
  accessKey: string;
  secretKey: string;
  bucketName: string;
}

export class S3CloudProvider implements ICloudProvider {
  private client: S3Client;
  private readonly bucketName: string;

  constructor(config: IS3Config) {
    this.client = new S3Client({
      region: config.region,
      credentials: {
        accessKeyId: config.accessKey,
        secretAccessKey: config.secretKey,
      },
    });
    this.bucketName = config.bucketName;
  }
  async uploadFile(file: Express.Multer.File, path: string): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Body: file.buffer,
      ContentType: file.mimetype,
      Key: `${path}/${new Date().toISOString()}-${file.originalname}`,
    });
    await this.client.send(command);
    return command.input.Key as string;
  }
  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
    await this.client.send(command);
  }
  async getFile(key: string): Promise<Buffer> {
    // const command = new GetObjectCommand({
    //   Bucket: this.bucketName,
    //   Key: key,
    // });
    // await this.client.send(command);
    // return command.input.Key as string;
    return Promise.resolve(new Buffer(""));
  }
}
