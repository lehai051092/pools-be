import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';

export function DateAfter(property: string, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'DateAfter',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          const relatedValue = (args.object as any)[relatedPropertyName];

          return (
            typeof value === 'string' &&
            typeof relatedValue === 'object' &&
            Date.parse(value) &&
            Date.parse(relatedValue) &&
            new Date(value) > new Date(relatedValue)
          );
        },
      },
    });
  };
}
